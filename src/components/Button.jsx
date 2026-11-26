function Button({ name = "", onClick = "" }) {
  return (
    <button className="text-white text-left" onClick={onClick}>
      {name}
    </button>
  );
}

export default Button;
