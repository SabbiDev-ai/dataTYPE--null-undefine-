const fn = (massage: string): never => {
    throw new Error(massage);
};
console.log(fn("Some think went wrong"));
