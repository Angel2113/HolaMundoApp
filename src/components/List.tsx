type Props = {
    data: string[];
}

function List({ data }:Props)
{
    return <ul className="list-group">
        {data.map((element) => {
            return <li className="list-group-item" key={element}>{element}</li>;
        })}
    </ul>
}

export default List;