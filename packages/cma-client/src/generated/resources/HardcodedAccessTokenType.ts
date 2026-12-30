import * as Utils from '@datocms/rest-client-utils';
import BaseResource from '../../BaseResource.js';
import type * as ApiTypes from '../ApiTypes.js';
import type * as RawApiTypes from '../RawApiTypes.js';

export default class HardcodedAccessTokenType extends BaseResource {
  static readonly TYPE = 'hardcoded_access_token_type' as const;

  /**
   * List all hardcoded API token types
   *
   * Read more: https://www.datocms.com/docs/content-management-api/resources/hardcoded-access_token_type/instances
   *
   * @throws {ApiError}
   * @throws {TimeoutError}
   */
  list() {
    return this.rawList().then((body) =>
      Utils.deserializeResponseBody<ApiTypes.HardcodedAccessTokenTypeInstancesTargetSchema>(
        body,
      ),
    );
  }

  /**
   * List all hardcoded API token types
   *
   * Read more: https://www.datocms.com/docs/content-management-api/resources/hardcoded-access_token_type/instances
   *
   * @throws {ApiError}
   * @throws {TimeoutError}
   */
  rawList(): Promise<RawApiTypes.HardcodedAccessTokenTypeInstancesTargetSchema> {
    return this.client.request<RawApiTypes.HardcodedAccessTokenTypeInstancesTargetSchema>(
      {
        method: 'GET',
        url: '/hardcoded-access-token-types',
      },
    );
  }
}
