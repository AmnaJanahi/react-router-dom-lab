import { useState } from 'react';
import { useNavigate } from 'react-router'

const newMailboxForm = {
    name: '',
    boxSize: '',
    boxOwner: ''
};


const MailboxForm = (props) => {

    const navigate = useNavigate() // check
    const [mailForm , setMailForm] = useState([])

    const handleChange = (event) => {
        setMailForm({
        ...mailForm,
        [event.target.name]: event.target.value,
    })
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        props.addBox(mailForm)
        setMailForm(newMailboxForm)
        navigate('/mailboxes')
        console.log('This is the newly added form: ', mailForm)
  }

    return(
        <>
        <h1>New Mailbox</h1>
        <form onSubmit={handleSubmit}>
            <label>Enter a Boxholder:</label>
            <input name="name" value={mailForm.name} onChange={handleChange}/>
            
            <label>Select a Box size:</label>
            <select value={mailForm.size} name="boxSize" onChange={handleChange}>
                <option >Select a box size</option>
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
            </select>
            
            <button type="submit">Submit</button>
        </form>
        </>
    )
} 
export default MailboxForm