import Card, { CardBody } from "./components/Card.tsx"
import List from "./components/List.tsx";

function App(){
    const list = ["Black", "White", "Red", "Blue"]
    return <Card>
        <CardBody title="My Title" text="Card Content" />
        <List data={list}/>
    </Card>;


}

export default App;