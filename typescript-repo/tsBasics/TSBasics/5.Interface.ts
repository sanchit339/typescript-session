// Interfaces are similar to type aliases, except they only apply to 'object' types.

interface Reactangle{
    height: number,
    width: number
}

const rectangle : Reactangle = {
    height: 10,
    width:20
};

// Extending the interfaces

interface ColouredRectangle extends Reactangle {
    color : string
}

const colourRectangle : ColouredRectangle = {
    height: 20,
    width : 10,
    color : "red"
}