import { useParams } from 'react-router'

const MailboxDetails = (props) => {

    const { mailboxId } = useParams();
    const selectedBox = props.mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
    );

    return(
        <>
        { selectedBox?
            <>
            <h2>Details</h2>
            <p>Boxholder: {selectedBox.name}</p>
            <p>Box Size: {selectedBox.boxSize}</p>
            </>
            :
            <p>Mailbox Not Found</p>
        }
        </>
    )

}
export default MailboxDetails