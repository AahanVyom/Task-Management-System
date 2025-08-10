import React, { useState } from "react";
import authService from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function LoginRegister(){
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({name:"", email:"", password:"", role:"worker"});
  const nav = useNavigate();

  const onChange = e => setForm({...form, [e.target.name]: e.target.value});

  const submit = async (e) => {
    e.preventDefault();
    try {
      if(isRegister){
        await authService.register(form);
        setIsRegister(false);
        alert("Registered! Please login.");
      } else {
        const { data } = await authService.login({email: form.email, password: form.password});
        authService.saveToken(data.access_token);
        authService.saveUser(data.user);
        nav("/");
      }
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4">
            <h3>{isRegister ? "Register" : "Login"}</h3>
            <form onSubmit={submit}>
              {isRegister &&
                <>
                  <div className="mb-2">
                    <input name="name" className="form-control" placeholder="Name" value={form.name} onChange={onChange}/>
                  </div>
                  <div className="mb-2">
                    <select name="role" className="form-control" value={form.role} onChange={onChange}>
                      <option value="worker">Worker</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </>
              }
              <div className="mb-2">
                <input required name="email" type="email" className="form-control" placeholder="Email" value={form.email} onChange={onChange}/>
              </div>
              <div className="mb-2">
                <input required name="password" type="password" className="form-control" placeholder="Password" value={form.password} onChange={onChange}/>
              </div>
              <button className="btn btn-primary">{isRegister ? "Register" : "Login"}</button>
            </form>
            <hr />
            <div>
              <button className="btn btn-link" onClick={()=>setIsRegister(!isRegister)}>
                {isRegister ? "Already have an account? Login" : "Create account"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
