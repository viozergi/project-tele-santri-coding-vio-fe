//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api/index.jsx';

export default function PostCreate() {

    //define state
    const [image, setImage] = useState('');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    //state validation
    const [errors, setErrors] = useState({});

    //useNavigate
    const navigate = useNavigate();

    //loading state
    const [loading, setLoading] = useState(false);

    //method handle file change
    const handleFileChange = (e) => {
        setImage(e.target.files[0]);
    }

    //method store post
    const storePost = async (e) => {
        e.preventDefault();
        console.log("Celyn lagi bantuin kirim data ya sayangg...");
        setLoading(true);

        //init FormData
        const formData = new FormData();

        //append data
        formData.append('image', image);
        formData.append('title', title);
        formData.append('content', content);

        //send data with API
        await api.post('/api/posts', formData)
            .then(() => {

                //redirect to posts index
                navigate('/posts');

            })
            .finally(() => {
                setLoading(false);
            })
            .catch(error => {

                //set errors response to state "errors"
                if (error.response) {
                    // Laravel validation errors are usually in error.response.data.errors
                    setErrors(error.response.data.errors || error.response.data);
                } else {
                    console.error("API Error:", error);
                    alert("Celyn sedih.. sepertinya servernya belum jalan atau ada masalah koneksi sayangg.. 🥺");
                }
            })
    }

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <form onSubmit={storePost}>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Image</label>
                                    <input type="file" onChange={handleFileChange} className="form-control" />
                                    {
                                        errors.image && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.image[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Title</label>
                                    <input type="text" className="form-control" onChange={(e) => setTitle(e.target.value)} placeholder="Title Post" />
                                    {
                                        errors.title && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.title[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Content</label>
                                    <textarea className="form-control" onChange={(e) => setContent(e.target.value)} rows="5" placeholder="Content Post"></textarea>
                                    {
                                        errors.content && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.content[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <button type="submit" className="btn btn-md btn-primary rounded-sm shadow border-0" disabled={loading}>
                                    {loading ? 'SABAR YAA...' : 'SAVE'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
