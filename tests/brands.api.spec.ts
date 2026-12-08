import { test, expect } from '@playwright/test';
import BrandController from '../controller/brand.controller';

test.use({ baseURL: 'https://practice-react.sdetunicorns.com' });

test.describe('Brands API', () => {
  let brandController: BrandController;
  let brandId: string | undefined;

  test.beforeEach(async ({ request }) => {
    brandController = new BrandController(request);
  });

  test.afterEach(async () => {
    if (brandId) {
      const response = await brandController.deleteBrand(brandId);
      expect(response.status()).toBe(200);
      brandId = undefined;
    }
  });

  test('Get the list of brands', async () => {
    const response = await brandController.getBrands();
    expect(response.status()).toBe(200);

    const brands = await response.json();
    expect(brands.length).toBeGreaterThan(0);
    expect(brands[0]).toHaveProperty('_id');
    expect(brands[0]).toHaveProperty('name');
  });

  test('Create and update a brand', async () => {
    const name = `PW ${crypto.randomUUID().slice(0, 8)}`;

    const createResponse = await brandController.createBrand(name);
    expect(createResponse.status()).toBe(200);

    const newBrand = await createResponse.json();
    brandId = newBrand._id;
    expect(newBrand.name).toBe(name);

    const readResponse = await brandController.getBrand(newBrand._id);
    expect(readResponse.status()).toBe(200);

    const savedBrand = await readResponse.json();
    expect(savedBrand.name).toBe(name);

    const newName = `PW ${crypto.randomUUID().slice(0, 8)}`;
    const updateResponse = await brandController.updateBrand(newBrand._id, newName);
    expect(updateResponse.status()).toBe(200);

    const updatedResponse = await brandController.getBrand(newBrand._id);
    const updatedBrand = await updatedResponse.json();
    expect(updatedBrand.name).toBe(newName);
  });

  test('Ask for a brand that does not exist', async () => {
    const response = await brandController.getBrand('000000000000000000000000');
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.error).toBe('Brand not found.');
  });
});
