import { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import emailjs from "@emailjs/browser";

function MovieReview()
{
     const rName = useRef();

     const [name, setName] = useState("");
     const [rating, setRating] = useState("");
     const [review, setReview] = useState("");
     const [sending, setSending] = useState(false);
     const [msg, setMsg] = useState("");
     const [btnText, setBtnText] = useState("Submit Movie Review");

     const hName = (event) => { setName(event.target.value); }
     const hRating = (event) => { setRating(event.target.value); }
     const hReview = (event) => { setReview(event.target.value); }
 
     const check_and_mail = (event) => {
           event.preventDefault();


           if(name === "")
           {
              toast.error("name shud not be empty", {autoClose:2000});
              setMsg("");
              rName.current.focus();
              return;
           }

           setSending(true);
           setBtnText("Emailing your review");
           let data = {"name":name, "rating":rating, "review":review};

           emailjs.send(
                   "service_112233",
                   "template_112233",
                   data,
                   {
                        publicKey:"d2HrluaIj3UWjq2yu"
                   }
           )
           .then(res => {
                      setMsg("thank uh for the review");
                      setSending(false);
                      setBtnText("Submit Movie Review");
                      setName("");
                      setRating("4");
                      setReview("");
                      rName.current.focus();
           })
           .catch(err => {
                      setMsg("email issue " + err);
           });
           setMsg(m);
           
     }
     return(
     <>
              <h1> Movie Review App </h1>
              <ToastContainer/>
              <div className="fc">
              <form onSubmit={ check_and_mail }>
                    <label> Movie Name </label>
                    <br/>
                    <input type="text"
                           placeholder="Enter Movie Name"
                           ref={ rName }
                           onChange = { hName }
                           value={ name }
                    />
                    <br/><br/>
                    <label> Select Rating </label>
                    <br/>
                    <input type="radio"
                           name="rating"
                           value="1"
                           onChange = { hRating }
                    />1
                    <input type="radio"
                           name="rating"
                           value="2"
                           onChange = { hRating }
                    />2
                    <input type="radio"
                           name="rating"
                           value="3"
                           onChange = { hRating }
                    />3
                    <input type="radio"
                           name="rating"
                           value="4"
                           defaultChecked={ true }
                           onChange = { hRating }
                           checked = { rating === "4" }
                    />4
                    <input type="radio"
                           name="rating"
                           value="5"
                           onChange = { hRating }
                    />5
                    <br/><br/>
                    <label> Moview Review </label>
                    <br/>
                    <textarea
                         placeholder="Enter Movie Review"
                         row={3}
                         col={30}
                         onChange = {hReview}
                         value={ review }
                    ></textarea>  
                    <br/><br/>
                    <input type="submit"
                           value={btnText}
                           disabled={ sending }
                    />
              </form>
              </div>
                    <h2> { msg }</h2>
     </>
     );
}
export default MovieReview;













