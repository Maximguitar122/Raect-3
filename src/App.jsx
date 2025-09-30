
import Card from './Card'
import './App.css'

function App() {
  return (
 <div className = 'App'>
   <Card
     headerColor={'green'}
     headerText={'Basic'}
     price={'$ 0.99'}
     description={[
       {text: "Sample Text Here", available: true},
       {text: "Other Text Title", available: false},
       {text:"Text Space Goes Here", available: false },
       {text: "Description Space", available: true},
     ]}
     footerColor={'green'}
     footerText= "Select Packges"

   />
   <Card

     headerColor={'blue'}
     headerText={'Standart'}
     price={'$ 2.99'}
     description={[
       {text: "Sample Text Here", available: true},
       {text: "Other Text Title", available: true},
       {text:"Text Space Goes Here", available: true },
       {text: "Description Space", available: false},
     ]}
     footerColor={'blue'}
     footerText="Select Packges"
   />
   <Card
   headerColor={'darkBlue'}
   headerText={'Premium'}
   price={'$ 5.99'}
   description={[
     {text: "Sample Text Here", available: true},
     {text: "Other Text Title", available: true},
     {text:"Text Space Goes Here", available: true },
     {text: "Description Space", available: true},
   ]}
   footerColor={'darkBlue'}
   footerText="Select Packges"
   />

 </div>
  )
}

export default App
