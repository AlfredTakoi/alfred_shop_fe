import { initAlert } from '@material-tailwind/html';
import { useEffect } from 'react';

export default function Home() {

    useEffect(() => {
        initAlert();
    }, []);

    return (
        <>
            
        </>
    )
}