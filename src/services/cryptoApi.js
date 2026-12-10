import axios from "axios";

const BASE_URL = "https://api.coingecko.com/api/v3";
const API_KEY = "CG-8vcoDtATthhHU28VLaJTC5ip";

export const cryptoApi = axios.create({ baseURL: BASE_URL });

export const getCoinsList = (page, currency) => `/coins/markets?vs_currency=${currency}&per_page=20&page=${page}&order=market_cap_desc&x_cg_demo_api_key=${API_KEY}`;

export const getSearchCoins = (query) => `/search?query=${query}&x_cg_demo_api_key=${API_KEY}`;

export const getMarketChart = (coin) => `/coins/${coin}/market_chart?vs_currency=usd&days=7&x_cg_demo_api_key=${API_KEY}`;

export const getCoin = (id) => `/coins/${id}`;