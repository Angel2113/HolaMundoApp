import { useState } from "react";

type Props = {
    data: string[];
    onSelect?: (element: string) => void;
}

function List({ data, onSelect }:Props)
{
    const [index, setIndex] = useState(1)
    const handleClick = (i: number, element:string)=> {
        setIndex(i);
        onSelect?.(element);
    }

    return <ul className="list-group">
        {data.map((element:string, i:number) => {
            return <li className={`list-group-item ${index === i ? "active" : ""}`}
                       key={element}
                       onClick={ () => handleClick(i, element) }>{element}</li>;
        })}
    </ul>
}

export default List;