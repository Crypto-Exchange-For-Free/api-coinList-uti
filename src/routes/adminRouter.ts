import { listTokenDataMiddleware, tokenDataMiddleware } from '@/common/middlewares';
import { createListToken, createToken, deleteTokenById, getTokenByCurrencyId, getTokenIdList, getTokenList } from '@/modules/admin/controller';
import { editTokenById } from '@/modules/admin/controller/editTokenById';
import { Router } from 'express';
const AdminRouter = Router();
export default AdminRouter;

AdminRouter.get('/tokens', getTokenList);
AdminRouter.get('/tokens/id', getTokenIdList);
AdminRouter.get('/token/detail/:currencyId', getTokenByCurrencyId);
AdminRouter.post('/token', tokenDataMiddleware, createToken);
AdminRouter.post('/token/list', listTokenDataMiddleware, createListToken);
AdminRouter.put('/token/:id', tokenDataMiddleware, editTokenById);
AdminRouter.delete('/token/:id', deleteTokenById);