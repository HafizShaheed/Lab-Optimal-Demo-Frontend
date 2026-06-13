import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCookie } from '../assets/helpers/Helpers';
import axios from 'axios';
import { CircularProgress } from '@mui/material';

function dummyFile() {
    // form state
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [authorName, setAuthorName] = useState('');
    const [featuredImagesPath, setFeaturedImagesPath] = useState('');
    const [autherImagePath, setAutherImagePath] = useState('');
    const [biomarkers, setBiomarkers] = useState([]);
    const [categories, setCategories] = useState('');
    const [authorDescription, setAuthorDescription] = useState('');
    // form state

    // extra states
    const [isLoader, setIsLoader] = useState(false); // for loader
    const [isModalShow, setIsModalShow] = useState(false); // for modal show
    const [modalText, setModalText] = useState(''); // for modal text
    // extra states

    const navigate = useNavigate();
    let token = getCookie();
    let config = {
        headers: {
            Authorization: `${token}`,
        },
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!title) {
            setIsModalShow(true);
            setModalText('Kindly fill the title');
        }
        else if (!content) {
            setIsModalShow(true);
            setModalText('Kindly fill the content');
        }
        else if (biomarkers.length < 1) {
            setIsModalShow(true);
            setModalText('Kindly select atleast one biomarker');
        }
        else if (!featuredImagesPath) {
            setIsModalShow(true);
            setModalText('Kindly select featured image');
        }
        else if (!categories) {
            setIsModalShow(true);
            setModalText('Kindly select category');
        }
        else if (!autherImagePath) {
            setIsModalShow(true);
            setModalText('Kindly select author image');
        }
        else if (!authorName) {
            setIsModalShow(true);
            setModalText('Kindly select author name');
        }
        else if (!authorDescription) {
            setIsModalShow(true);
            setModalText('Kindly select author description');
        }
        else {
            setIsLoader(true);
            try {
                // const formData = new FormData();
                // formData.append('display_picture', display_picture);
                // links.forEach((v, i) => {
                //     formData.append(`links[${i}][title]`, v.title);
                //     formData.append(`links[${i}][link]`, v.link);
                // });
                // let response = await axios.post(`${process.env.REACT_APP_BASE_URL}/recommendation/add`, formData, config);
            }
            catch (err) {
                console.error('ERROR', err);
            }
            setIsLoader(false);
        }
    };

    useEffect(() => {
        if (token) {
            (async () => {
                setIsLoader(true);
                try {
                    const response = axios.get(`${process.env.REACT_APP_BASE_URL}/biomarker/get`, config);
                    console.log('response', response.data);
                }
                catch (err) {
                    console.error('ERROR', err);
                }
                setIsLoader(false);
            })();
        }
        else {
            navigate('/');
        }
    }, []);
    return (
        <>
            {true &&
                <CircularProgress />
            }
            <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} />
        </>
    )
}

export default dummyFile;