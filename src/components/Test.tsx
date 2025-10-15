interface Props {
	children: string;
}

function Test({children}: Props) {
	return (
	<>
	<div className="d-flex justify-content-around bg-primary text-white">
		<div className="d-flex">
			<button className="btn btn-primary">botão</button> 
			<p> {children} </p> 
		</div>
		<div className="d-flex">
			<button className="btn btn-primary">três pontos</button> <button className="btn btn-primary">estrela</button>
		</div>
	</div>
	</>
	)

}

export default Test
