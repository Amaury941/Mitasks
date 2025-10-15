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
            	<div className="d-flex justify-content-around">
		    	<div>
			<button className="btn btn-primary"> [] </button>
			<span> {item} </span>
			</div>
			
			<div>
			<button className="btn"> ... </button>
                	<button className="btn"> star </button>
			</div>
		</div>
	</li>
        ))}    

        </ul>
                </>
    )};

export default ListTasks;
