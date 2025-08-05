
const TokenKeep = () =>{

    const getToken = () => sessionStorage.getItem("token");
    const setToken = ( bearerToken: string ) => sessionStorage.setItem("token", bearerToken);
    const removeToken = () => sessionStorage.removeItem('token');

    return { getToken, setToken, removeToken };
}


export { TokenKeep };