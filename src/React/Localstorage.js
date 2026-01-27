import { useEffect, useState } from "react";

function Localstorage() {
    const [text, setText] = useState("");

    useEffect(() => {
        const getText = localStorage.getItem('autosave-text');
        if (getText) {
            setText(getText);
        }
    }, []);
     // 🔹 Restore from localStorage on page load
    
    useEffect( () => {
        localStorage.setItem('autosave-text',text)
    }, [text])

    const handleReset = () => {
        setText('');
        localStorage.removeItem('autosave-text')
    }
    return (
        <div className="d-flex flex-col"  style={styles.container}>
            <h1>Auto Save Input</h1>
            <textarea value={text} placeholder="Start Typing"
                onChange={(e) => setText(e.target.value)} style={styles.textarea} />
            {/* your code here  */}
            <button onClick={handleReset}>Reset</button>
        </div>
    );
}
const styles = {
    container: {
        maxWidth: "400px",
        margin: "70px auto",
        textAlign: "center",
        display: "flex",
        flexDirection: "column"
    },
    textarea: {
        width: "300px",
        height: "50px",
        padding: "30px",
        fontSize: "16px",
        border: "1px solid #dcdcdc",
        marginBottom:"40px"
        
    },
    button: {
        marginTop: "30px",
        padding: "8px 16px",
        cursor: "pointer"
    }
};
export default Localstorage;
