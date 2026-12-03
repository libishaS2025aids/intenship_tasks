
import { useContext } from 'react';
import UserContext from '../UserContext.jsx';

function Profile(){
    const { name, age } = useContext(UserContext);

    return(
    <>
        <h1>Hii, {name}..!!</h1>
        <h1>Age: {age}</h1>
        </>
    );
}
export default Profile;
