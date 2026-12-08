import { APIRequestContext } from '@playwright/test';

class BrandController {
  request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  getBrands() {
    return this.request.get('/api/test/brands');
  }

  getBrand(id: string) {
    return this.request.get(`/api/test/brands/${id}`);
  }

  createBrand(name: string) {
    return this.request.post('/api/test/brands', { data: { name } });
  }

  updateBrand(id: string, name: string) {
    return this.request.put(`/api/test/brands/${id}`, { data: { name } });
  }

  deleteBrand(id: string) {
    return this.request.delete(`/api/test/brands/${id}`);
  }
}

export default BrandController;
