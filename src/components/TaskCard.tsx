import type { ReactNode } from "react";

interface Props {
    title?: string,
    children?: ReactNode,
    buttonMessage?: string;

}
function taskCard({title,children,buttonMessage}: Props) {
    return (
            <>
            <div className="card">
                <div className="card-body">
                    <div className="d-flex justify-content-between">
                        <h5 className="card-title">{title}</h5>
                    </div>
                    <a href="#" className="btn btn-primary">{buttonMessage}</a>
                    <p className="card-text">{children}</p>
                </div>
            </div>
            </>
    );
}

export default taskCard