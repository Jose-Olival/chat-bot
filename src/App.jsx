import { Icons } from "./componets/Icons"

function App() {

  return (
    <main>
      <div className="title-cont">
        <Icons icon='bot' />
        <h1>Empieza a chatear</h1>
      </div>
      <form className="chat-box">
        <textarea type="text" placeholder="Envia un mensaje"/>
        <button type='submit' className="send-btn">
          <Icons icon='arrow-up' />
        </button>
      </form>
    </main>
  )
}

export default App
