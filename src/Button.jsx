import "./Button.css"

function Button({title}) {
    return <button className="btn">{title}</button>
}
function DisableButton({title}) {
    return <button className="btn d-btn">{title}</button>
}
function ConfirmButton({title}) {
    return <button className="btn c-btn">{title}</button>
}

export default Button
export { DisableButton, ConfirmButton }