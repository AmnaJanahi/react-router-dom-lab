import {useState} from 'react'
import { BrowserRouter as Router, Routes, Route} from 'react-router'

import NavBar from './component/NavBar/NavBar'
import MailboxForm from './component/MailboxForm/MailboxForm'
import MailboxDetails from './component/MailboxDetails/MailboxDetails'
import MailboxList from './component/MailboxList/MailboxList'

const App = () => {

  const [mailboxes, setMailboxes] = useState([])

  function addBox(newMailboxes) {
    newMailboxes._id = mailboxes.length +1 
    setMailboxes([...mailboxes, newMailboxes])
    console.log('This is the current list: ', mailboxes)
  }


  return (
    <>
      <Router>
         <NavBar/>
        <Routes>
        <Route path = '/' element= {<main><h1>Post Office</h1></main>}></Route>
        <Route path = '/mailboxes' element={<MailboxList mailboxes={mailboxes}/>}></Route>
        <Route path = '/new-mailbox' element={<MailboxForm  addBox={addBox}/>} add></Route>
        <Route path = '/mailboxes/:mailboxId' element={<MailboxDetails mailboxes={mailboxes}/>}></Route>
        </Routes>
      </Router>
    </>
  )

}

export default App;