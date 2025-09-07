import "./CreateC.css";
import { useNavigate } from "react-router-dom";

const CreateC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/customers"); // بيرجع على customers
  };

  return (
    
      <div
        className="create-container"
        style={{ backgroundImage: "url('/background.jpg')" }}
        >
      <div className="create-box">
        <h1 className="title">Create An Account</h1>
        <p className="subtitle">
          Create an account to enjoy all the services without any ads for free!
        </p>

        <div className="logo">C</div>

        <form className="form">
          <div className="row">
            <input type="text" placeholder="Placeholder" />
            <input type="text" placeholder="Placeholder" />
          </div>
          <div className="row">
            <input type="text" placeholder="Placeholder" className="full-width" />
          </div>
          <div className="row">
            <input type="text" placeholder="Placeholder" />
            <input type="text" placeholder="Placeholder" />
          </div>
          <div className="row">
            <input type="text" placeholder="Placeholder" />
            <input type="text" placeholder="Placeholder" />
          </div>

          <div className="buttons">
            <button type="submit" className="save">Save</button>
            <button 
              type="button" 
              className="back" 
              onClick={handleBack}
            >
              Back
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateC;
