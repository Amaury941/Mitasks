interface Props {
    title?: string;
    children: Array<string>;
}
function ListTasks ({title,children}:Props) {
    return (
        <> 
        <h5 className="text-left">!{title}</h5>
        <ul className="list-group list-group-flush">
            {children.map((item)=>(
            <li className="list-group-item">
                <button className="btn"> [] </button>
                <button className="btn">{item} </button>
                <button className="btn"> ... </button>
                <button className="btn"> star </button>

            </li>
        ))}    

        </ul>
                </>
    )};

export default ListTasks;