import styled from "styled-components"; {/*crea un nuevo componente con otro nombre*/}

{/*componente estilizado con sus estilos*/}
const StyledButton = styled.button`
                                    background-color: ${props => props.blue ? "blue" : "grey"};
                                    color: white;
`

const Button = ({ children, blue }) => { {/*children: podemos colocar elementos internamente de HTML*/}
    return <StyledButton blue = { blue }> { children } </StyledButton>;
}

export default Button;