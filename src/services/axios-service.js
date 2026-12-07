/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : AxiosService
 * Logic  : Thin HTTP wrapper around axios for GET, POST, PUT, and DELETE calls
 *          with optional request header/config forwarding.
 */

import axios from 'axios';

class AxiosService {
  postService(url = '', body = null, useHeaders = false, requestConfig = null) {
    return axios.post(url, body, useHeaders ? requestConfig : undefined);
  }

  getService(url = '', useHeaders = false, requestConfig = null) {
    return axios.get(url, useHeaders ? requestConfig : undefined);
  }

  putService(url = '', body = null, useHeaders = false, requestConfig = null) {
    return axios.put(url, body, useHeaders ? requestConfig : undefined);
  }

  deleteService(url = '', useHeaders = false, requestConfig = null) {
    return axios.delete(url, useHeaders ? requestConfig : undefined);
  }
}

export default new AxiosService();
