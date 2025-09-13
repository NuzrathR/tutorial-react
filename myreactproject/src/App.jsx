import './index.css'
import Card from './components/card.jsx';
import MapComp from './components/MapComp.jsx';
import StateComp from './components/StateComp.jsx';
import EffectComp from './components/EffectComp.jsx';



function App() {
  return(
    <div className='card_component'>

      <Card uni = "OUSL" para="This is one"/>

      <Card uni = "NIBM" para="This is two"/>

      {/* <MapComp/>  */}
      {/* <StateComp/> */}
      {/* <EffectComp/> */}
       
    </div>
    
  );

}
  export default App;


      