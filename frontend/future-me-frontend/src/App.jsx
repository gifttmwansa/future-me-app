import { useState } from "react";
  function App(){
    const [title, setTitle]=useState("");
    const [letter, setLetter]=useState("");
    const [openDate, setOpenDate]=useState("");
    
    function handleSubmit(event){
      event.preventDefault();

      const letterData={
        title:title,
        content: letter,
        open_date: openDate,
      };


  // Handles the form submission securely
  const handleSubmit = async (event) => {
    event.preventDefault(); // Prevents browser reload

    // try {
    //   const response = await fetch("http://127.0.0", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify(letterData),
    //   });

     


      try{
        const response = await fetch("http://127.0.0.1:8001/letters",{
          method:"POST",
          headers:{
            "Content-Type": "application/json"
          },
          body: JSON.stringify(letterData),
        });

        const data = await 
        response.json();
        console.log("Saved:", data);

        alert("Letter saved successfully!");

        setTitle("");
        setLetter("");
        setOpenDate("");
      }catch (error){
        console.error(error);
        alert("Something went wrong!");
      };
      
    }
    return(
      <div>
        <h1>Future Me</h1>
        <p>Write a letter to your future self.</p>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Title</label>
            <br />
            <input type="title"
                   placeholder="Enter a title"
                   value={title}
                   onChange={(e)=>setTitle(e.target.value)}  />
          </div>
          <br />
        
          <div>
            <label> Your Letter</label>
            <br />
            <textarea rows="8"
                      placeholder="Write your letter here..."></textarea>
          </div>

          <br />

          <div>
            <label>Open Date</label>
            <br />
            <input type="date"
                   value={openDate}
                   onChange={(e)=>setOpenDate(e.target.value)}
            />
          </div>
          <br />

          <button type="submit">Save Letter</button>
        </form>

        <hr />
        <h2>Preview</h2>
        <p><strong>Title:</strong> {title}</p>
        
        <p><strong>Letter:</strong></p>
        <p>{letter}</p>
        
        <p><strong>Open Date:</strong></p>
      </div>
    );
  }
  }
export default App;
