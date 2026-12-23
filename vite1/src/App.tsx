import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Boxi from './componenet____Multi___/box.tsx'



function App() {
  const [count, setCount] = useState(0)

  let [namee,Setnamee] =useState<string>("default");
  let [rolee,Setrolee] =useState<string>("default");
  let [avatar,Setavatar] =useState<string|null>("default");
  let [error,Seterror] =useState<string|null>("default");
  let [hasunsavedchanges,setunsavedchangeds] =useState<boolean>(false);
  let [issaving,Setissaving] =useState<boolean>(false);


let a1 = document.getElementById("Cl_myid");
let a2 =document.getElementById("Cl_myid2");

function FU_gonm(){

   a1.value = namee+` check`;
   a2.value = rolee +` check`;
}
function FU_reset(){

  a1.value =``;
  a2.value =``;

}

  return (
    <>

    <article className='CL_2flex'>
      <Boxi>
        <figure className='Cl_flex03'>
          <img src={reactLogo} alt="" />
        </figure>

        <input type="text" name="" id="Cl_myid"  placeholder='Name'  onChange={(mabaaref)=>{
           Setnamee(  mabaaref.target.value);
           console.log(`name is ${namee}`); 
        }} />
        <input type="text" id='Cl_myid2' placeholder='Role'
        onChange={(mabaref2)=>{

            Setrolee(mabaref2.target.value);
            console.log(`role is ${rolee}`);

        }}
        
        
        />
        <input type="file" id='Cl_myid3' accept='image/*' />
        <div className='Cl_flexi'>
      <button>Save</button>
      <button>Remove Avatar</button>
      <button onClick={()=>{
        
        FU_reset();
      }}>Reset</button>
      <button onClick={()=>{
          FU_gonm();


      }}  >Check</button>
      </div>

      </Boxi>
      </article>

    </>
  )
}

export default App
