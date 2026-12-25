try {
    throw new Error("Whoops!");
  } catch (e) {
    console.error(`${e.name}: ${e.message}`); // name : 'Error' && message : 'message'
  }
  