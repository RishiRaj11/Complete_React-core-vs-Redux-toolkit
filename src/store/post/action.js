export const FETCH_POST_REQUEST = " FETCH_POST_REQUEST";
export const FETCH_POST_SUCCESS = " FETCH_POST_SUCCESS";
export const FETCH_POST_FAILURE = "FETCH_POST_FAILURE";

export const fetchPost = () => {
  return async (dispatch) => {
    dispatch({ type: FETCH_POST_REQUEST });
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
      const data = await res.json();
      dispatch({ type: FETCH_POST_SUCCESS, payload: data });
    } catch (e) {
      dispatch({ type: FETCH_POST_FAILURE, payload: e.message });
    }
  };
};
