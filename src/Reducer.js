import { act } from "react"

function Reducer(prev = { loading: false, error: '', Posts: [] }, action) {
    switch (action.type) {
        case 'Fetch-loading':
            return {
                ...prev,
                loading: true
            }
        case 'Get-posts':
            return {
                ...prev,
                loading: false,
                Posts: action.payLoad
            }

        // case 'Add-title':
        //     return {
        //         ...prev,
        //         loading: false,
        //         Posts: [...prev.Posts, action.payLoad]

        //     }
        case 'error':
            return {
                ...prev,
                loading: false,
                error: action.payLoad
            }

        default:
            return prev
    }
}



export default Reducer