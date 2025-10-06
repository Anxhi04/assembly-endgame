export default function Language(props) {

    return(
        <div className="language" style={{backgroundColor: props.backgroundColor, color: props.color}}>
            {props.name}
        </div>
    )
}