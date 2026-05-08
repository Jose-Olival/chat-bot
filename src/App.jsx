import { Icons } from "./componets/Icons"
import useChat from "./hooks/useChat"

function App() {
  const { messages, addMessage } = useChat()

  const handleSubmit = (event) => {
    event.preventDefault()
    const textarea = document.getElementById('msg-box')
    const content = textarea.value.trim()
    if (content) {
      addMessage('user', content)
      textarea.value = ''
    }
  } 

  return (
    <main>
      {
        messages.length > 0  ? 
        <ul className="messages-cont">
          {messages.map((msg, index) => {
            const className =  msg.autor === 'user' ? 'user' : ''
          
            return (
              <li
                key={index}
                className={`msg ${className}`}
              >
                {msg.content}
              </li>
            )
          })}
        </ul>
        :
        <div className="title-cont">
          <Icons icon='bot' />
          <h1>Empieza a chatear</h1>
        </div>
      }
      <form onSubmit={handleSubmit} className={messages.length > 0 ? 'chat-bar' : 'chat-box'}>
        <textarea id="msg-box" type="text" placeholder="Envia un mensaje"/>
        <button type='submit' className="send-btn">
          <Icons icon='arrow-up' />
        </button>
      </form>
    </main>
  )
}

export default App
