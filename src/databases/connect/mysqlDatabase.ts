import config from '@/common/config';
import logger from '@/common/logger/logger';
import {
  DataSource,
  DataSourceOptions,
} from 'typeorm';

import { Tokens } from '../mysql/entities/coin_list/Tokens';
import { Currencies } from '../mysql/entities/peatio/Currencies'
import { Users } from '../mysql/entities/barong/Users';
import { TokenSocial } from '../mysql/entities/coin_list/TokenSocial';

class MysqlDatabase {
  connections: Array<{ nameSchema: string; dataSource: DataSource }> = [];

  initConnection(database: string, entities: any[]) {
    return {
      nameSchema: database,
      dataSource: new DataSource({
        ...config.mysqlConfig,
        database,
        entities,
      } as DataSourceOptions),
    };
  }
  coinListConnection = this.initConnection(
    config.getEnv('DB_COIN_LIST_DATABASE'),
    [Tokens, TokenSocial]
  );

  peatioConnection = this.initConnection(
    config.getEnv('DB_PEATIO_DATABASE'),
    [Currencies]
  );

  barongConnection = this.initConnection(
    config.getEnv('DB_BARONG_DATABASE'),
    [Users]
  );

  constructor() {
    this.connections = [
      this.peatioConnection,
      this.barongConnection,
      this.coinListConnection,
    ];
  }

  async _initialDatabase(dataSource: DataSource, nameSchema: string) {
    try {
      await dataSource.initialize();
      logger.info(`Connect to ${nameSchema} Successfully!`);
    } catch (error) {
      logger.error(`Can't connect to  ${nameSchema} Error: ${error}`);
      process.exit(1);
    }
  }

  async _disconnect(dataSource: DataSource, nameSchema: string) {
    try {
      await dataSource.destroy();
      logger.info(`Destroy to ${nameSchema} Successfully!`);
    } catch (error) {
      logger.error(`Can't Destroy to  ${nameSchema} Error: ${error}`);
      process.exit(1);
    }
  }

  async connect(): Promise<void> {
    await Promise.all(
      this.connections.map(({ dataSource, nameSchema }) =>
        this._initialDatabase(dataSource, nameSchema)
      )
    );
  }

  async disconnectAll(): Promise<void> {
    await Promise.all(this.connections.map(({ dataSource, nameSchema }) => this._disconnect(dataSource, nameSchema)));
  }
}

const mysqlDatabase = new MysqlDatabase();

export default mysqlDatabase;
