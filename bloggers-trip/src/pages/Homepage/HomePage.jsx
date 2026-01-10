import { Button } from "@/components/ui/button";
import React from "react";
import { useNavigate } from "react-router";

const HomePage = () => {
    
    const navigate = useNavigate()

    function handleLoginClick(){
        navigate("/login")
    }

    function handleRegisterLogin(){
        navigate("/login")
    }
    return (
      <div className="flex h-screen">
        <div className="w-1/2 bg-blue-200 p-4">
        <Button variant="outline" onClick={handleLoginClick} >Login</Button>
        </div>
  
        <div className="w-1/2 bg-green-200 p-4">
          <Button variant="outline" onClick={handleRegisterLogin} >Register</Button>
        </div>
      </div>
    );
  };
  
  export default HomePage;
  