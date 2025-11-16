import React from "react";
import { useForm } from "react-hook-form";
import "./app.css"

const App = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors,isSubmitting },
  } = useForm();

 async function onSubmit(data) {
  await new Promise((resolve) => setTimeout(resolve,5000))
 
console.log(data)
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
           <label>First name......</label>
        <input
        className={errors.firstName? 'input-error' : ""}
          {...register("firstName",{ required:'first name zarori hai ',
        maxLength:{value:5,message:'5 value dedo'} })}/>
        {errors.firstName && <p className="msg-error">{errors.firstName.message}</p>}
       
        <br />
        <br />

        </div>
        <div>
           <label>Mid name......</label>
        <input  {...register("midName",{maxLength:{value:6,message:'max value 3 hai bhai'}})}/>
        {errors.midName && <p>{errors.midName.message}</p>}
        <br />
        <br />

        </div>
       
        <div>
            <label>Last name......</label>
        <input  {...register("lastName" , { pattern:{value :/^[A-Za-z]+$/i ,message:"number na do " }})}/>
        {errors.lastName && <p>{errors.lastName.message}</p>}
         <input type="submit" disabled= {isSubmitting} value={isSubmitting ? "submiting" : "submit"}/>
        </div>
       
      </form>
    </div>
  );
};

export default App;
