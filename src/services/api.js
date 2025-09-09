import axios from 'axios'

export const fetchBreeds = () => axios.get('https://dogapi.dog/api/v2/breeds')