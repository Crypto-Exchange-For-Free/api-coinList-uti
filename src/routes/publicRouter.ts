import { getTokenDetailByCurrencyId } from '@/modules/public/controller';
import { getTokenList } from '@/modules/public/controller/getTokenList';
import { Router } from 'express';
const publicRouter = Router();

export default publicRouter;

publicRouter.get("/tokens", getTokenList);
publicRouter.get("/token/detail/:currencyId", getTokenDetailByCurrencyId);