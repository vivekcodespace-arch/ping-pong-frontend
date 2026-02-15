import { useEffect, useRef, useState } from "react"

const App = () => {

  const [socket, setSocket] = useState();
  const inputRef = useRef();
  function sendMessage(){
    if(!socket){
      return;
    }
    //@ts-ignore
    const input = inputRef.current.value;
    socket.send(input);
  }
  useEffect(()=>{
    const ws = new WebSocket("ws://localhost:8080");
    setSocket(ws);
    ws.onmessage = (ev)=>{
      alert(ev.data);
    }
  },[]);
  return (
    <div>
      <input type="text" placeholder="Message..." ref={inputRef}></input>
      <button onClick={sendMessage}>Go</button>

    </div>
  )
}

export default App
