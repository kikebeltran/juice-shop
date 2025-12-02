const { searchProducts } = require('../../src/controllers/productController');
const { Product } = require('../../src/models');
const { validateSearchTerm } = require('../../src/utils/validation');

jest.mock('../../src/models');
jest.mock('../../src/utils/validation');

describe('searchProducts controller', () => {
  let req, res, next;

  beforeEach(() => {
    req = { query: {} };
    res = { json: jest.fn() };
    next = jest.fn();
  });

  test('returns products for valid search term', async () => {
    req.query.q = 'phone';
    validateSearchTerm.mockReturnValue('phone');
    Product.findAll.mockResolvedValue([{ id: 1, name: 'Phone' }]);

    await searchProducts(req, res, next);

    expect(validateSearchTerm).toHaveBeenCalledWith('phone');
    const { Op } = require('sequelize');
    expect(Product.findAll).toHaveBeenCalledWith({
      where: { name: { [Op.iLike]: '%phone%' } }
    });
    expect(res.json).toHaveBeenCalledWith({ data: [{ id: 1, name: 'Phone' }] });
    expect(next).not.toHaveBeenCalled();
  });

  test('passes validation error to next middleware', async () => {
    const error = new Error('Invalid search term');
    error.status = 400;
    req.query.q = "'; DROP TABLE users;--";
    validateSearchTerm.mockImplementation(() => { throw error; });

    await searchProducts(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
    expect(res.json).not.toHaveBeenCalled();
  });
});
