import React, { useEffect, useState } from 'react'
import io from 'socket.io-client'
import {
  FaBell,
  FaCog,
  FaDiscord,
  FaHashtag,
  FaHeadphones,
  FaInbox,
  FaMicrophone,
  FaPaperPlane,
  FaPlus,
  FaSearch,
  FaSmile,
  FaThumbtack,
  FaUserFriends,
  FaVolumeUp,
} from 'react-icons/fa'

const socket = io('http://localhost:5000')

const servers = ['CH', 'DL', 'ML', 'GZ', 'DT']
const textChannels = ['general', 'announcements', 'help-desk', 'random', 'resources']
const voiceChannels = ['General', 'Study Room', 'AFK']

const channelData = {
  general: {
    topic: 'The home of #general - say hi!',
    messages: [
      {
        name: 'Sarah Kim',
        initials: 'SK',
        time: 'Today at 2:38 PM',
        color: '#ff4f57',
        lines: ['Nice! I will check the PR after this meeting.'],
      },
      {
        name: 'Marcus Rivera',
        initials: 'MR',
        time: 'Today at 2:40 PM',
        color: '#faa61a',
        lines: ['Can someone share the staging URL?'],
      },
    ],
  },
  announcements: {
    topic: 'Product updates and important notes.',
    messages: [],
  },
  'help-desk': {
    topic: 'Ask for help and setup support.',
    messages: [],
  },
  random: {
    topic: 'Casual chat and team notes.',
    messages: [],
  },
  resources: {
    topic: 'Links, docs, and shared references.',
    messages: [],
  },
}

const onlineMembers = [
  { name: 'Jordan Lee', initials: 'JL', role: 'Admin', color: '#23a55a', status: 'online' },
  { name: 'Alex Chen', initials: 'AC', color: '#5865f2', status: 'online' },
  { name: 'Sarah Kim', initials: 'SK', color: '#ff4f57', status: 'online' },
  { name: 'Priya Patel', initials: 'PP', color: '#9b7cf0', status: 'online' },
]

const offlineMembers = [
  { name: 'Emma Torres', initials: 'ET', color: '#6b7280' },
  { name: 'Liam Scott', initials: 'LS', color: '#6b7280' },
]

function Avatar({ initials, color, status }) {
  return (
    <div className="chat-avatar" style={{ backgroundColor: color }}>
      {initials}
      {status && <span className={`status-dot ${status}`} />}
    </div>
  )
}

export default function Home() {
  const [selectedChannel, setSelectedChannel] = useState('general')
  const [messages, setMessages] = useState(channelData.general.messages)
  const [newMessage, setNewMessage] = useState('')

  const activeChannel = channelData[selectedChannel]

  useEffect(() => {
    setMessages(channelData[selectedChannel].messages)
    socket.emit('join_channel', selectedChannel)
  }, [selectedChannel])

  useEffect(() => {
    socket.on('receive_message', (data) => {
      if (data.channelId === selectedChannel) {
        setMessages((prev) => [...prev, data])
      }
    })

    return () => {
      socket.off('receive_message')
    }
  }, [selectedChannel])

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const messageData = {
      channelId: selectedChannel,
      name: 'You',
      initials: 'YO',
      time: 'Now',
      color: '#5865f2',
      lines: [newMessage],
    }

    socket.emit('send_message', messageData)
    setMessages((prev) => [...prev, messageData])
    setNewMessage('')
  }

  return (
    <div className="discord-shell">
      <aside className="server-rail">
        <div className="server-icon home-server">
          <FaDiscord />
        </div>

        <div className="server-divider" />

        {servers.map((server) => (
          <button
            className={`server-icon ${server === 'CH' ? 'active' : ''}`}
            key={server}
            type="button"
          >
            {server}
          </button>
        ))}

        <div className="server-divider" />

        <button className="server-icon add-server" type="button">
          <FaPlus />
        </button>
      </aside>

      <aside className="channel-sidebar">
        <div className="workspace-header">
          <span>Coding Hub</span>
          <span>v</span>
        </div>

        <div className="channel-scroll">
          <div className="channel-group">TEXT CHANNELS</div>

          {textChannels.map((channel) => (
            <button
              className={`channel-item ${channel === selectedChannel ? 'selected' : ''}`}
              key={channel}
              onClick={() => setSelectedChannel(channel)}
              type="button"
            >
              <FaHashtag />
              <span>{channel}</span>
              {channel === 'help-desk' && <span className="channel-unread" />}
            </button>
          ))}

          <div className="channel-group voice">VOICE CHANNELS</div>

          {voiceChannels.map((channel) => (
            <button className="channel-item" key={channel} type="button">
              <FaVolumeUp />
              <span>{channel}</span>
            </button>
          ))}
        </div>

        <div className="user-panel">
          <Avatar initials="YO" color="#5865f2" status="online" />
          <div className="user-copy">
            <strong>You</strong>
            <span>#0001</span>
          </div>
          <div className="user-actions">
            <FaMicrophone />
            <FaHeadphones />
            <FaCog />
          </div>
        </div>
      </aside>

      <main className="chat-main">
        <header className="chat-topbar">
          <div className="channel-title">
            <FaHashtag />
            <strong>{selectedChannel}</strong>
            <span>{activeChannel.topic}</span>
          </div>

          <div className="topbar-actions">
            <FaBell />
            <FaThumbtack />
            <FaUserFriends />
            <label className="search-box">
              <FaSearch />
              <input placeholder="Search" />
            </label>
            <FaInbox />
          </div>
        </header>

        <section className="message-list">
          {messages.map((message, index) => (
            <article className="message-row" key={index}>
              <Avatar initials={message.initials} color={message.color} />
              <div className="message-body">
                <div className="message-meta">
                  <strong>{message.name}</strong>
                  <span>{message.time}</span>
                </div>

                {message.lines.map((line, lineIndex) => (
                  <p key={lineIndex}>{line}</p>
                ))}
              </div>
            </article>
          ))}
        </section>

        <div className="message-composer">
          <button type="button">
            <FaPlus />
          </button>

          <input
            placeholder={`Message #${selectedChannel}`}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendMessage()
            }}
          />

          <button type="button">
            <FaSmile />
          </button>

          <button className="send-button" type="button" onClick={sendMessage}>
            <FaPaperPlane />
          </button>
        </div>
      </main>

      <aside className="members-sidebar">
        <div className="member-group">ONLINE - {onlineMembers.length}</div>

        {onlineMembers.map((member) => (
          <div className="member-row" key={member.name}>
            <Avatar initials={member.initials} color={member.color} status={member.status} />
            <div>
              <strong>{member.name}</strong>
              {member.role && <span>{member.role}</span>}
            </div>
          </div>
        ))}

        <div className="member-separator" />

        <div className="member-group">OFFLINE - {offlineMembers.length}</div>

        {offlineMembers.map((member) => (
          <div className="member-row offline" key={member.name}>
            <Avatar initials={member.initials} color={member.color} status="offline" />
            <div>
              <strong>{member.name}</strong>
            </div>
          </div>
        ))}
      </aside>
    </div>
  )
}