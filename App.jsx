import './App.css'
 import DeleteExapmle from './Component/DeleteExample'
// import SignupForm from './components/Example2'
// import ExampleAPI from './components/ExampleAPI'
// import ExampleUseReducer from './components/ExampleUseReducer'
import GetExample from './Component/GetExample'
 import PatchExample from './Component/PatchExample'
import PostExample from './Component/PostExample'
 import PutExample from './Component/PutExample'

function App() {
  return (
   <div>
     {/* <ExampleUseReducer /> */}
     {/* <SignupForm /> */}
      {/* <ExampleAPI /> */}
      <GetExample />
      <PostExample/>
      <PutExample/>
      <PatchExample />
      { <DeleteExapmle /> }
   </div>
  )
}

export default App

