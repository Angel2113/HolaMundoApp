import Card, { CardBody } from "./components/Card.tsx"
import List from "./components/List.tsx";

function App(){
    const list = ["Black", "White", "Red", "Blue"]
    const handleSelect = (element:string) => {
        console.log("element is ", element)
    }
    return <Card>
        <CardBody title="My Title" text="Card Content" />
        <List data={list} onSelect={ handleSelect }/>
    </Card>;


}

export default App;