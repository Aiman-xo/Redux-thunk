import axios from 'axios'

function Actions() {
    return async function (dispatch) {
        dispatch({
            type: 'Fetch-loading'
        })

        try {
            const resp = await axios.get('http://localhost:3000/posts');
            const data = resp.data

            dispatch({
                type: 'Get-posts',
                payLoad: data
            })




        } catch (err) {
            dispatch({
                type: 'error',
                payLoad: err.message
            })
        }
    }
}


function PostAction(val) {
    return async function (dispatch) {
        const title = await axios.post('http://localhost:3000/posts', {
            title: val
        });

        dispatch({
            type: 'Add-title',
            payLoad: title.data
        })
    }
}
export { Actions, PostAction };