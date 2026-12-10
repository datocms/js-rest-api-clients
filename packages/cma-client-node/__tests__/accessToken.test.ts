import { generateNewCmaClient } from '../../../jest-helpers/generateNewCmaClient';

describe('Access tokens', () => {
  it.concurrent('create, find, list, update, destroy', async () => {
    const client = await generateNewCmaClient();

    const role = await client.roles.create({
      name: 'Translator',
    });

    // A new project comes with default tokens: count them, as their number
    // is a choice of the API.
    const defaultTokens = await client.accessTokens.list();

    const token = await client.accessTokens.create({
      name: 'Translator token',
      can_access_cda: true,
      can_access_cda_preview: false,
      can_access_cma: false,
      role: {
        id: role.id,
        type: 'role',
      },
    });

    const foundAccessToken = await client.accessTokens.find(token);
    expect(foundAccessToken.id).toEqual(token.id);

    const allAccessToken = await client.accessTokens.list();
    expect(allAccessToken).toHaveLength(defaultTokens.length + 1);

    const updatedToken = await client.accessTokens.update(token, {
      name: 'Updated',
      can_access_cda: token.can_access_cda,
      can_access_cda_preview: token.can_access_cda_preview,
      can_access_cma: token.can_access_cma,
    });
    expect(updatedToken.name).toEqual('Updated');

    await client.accessTokens.destroy(token);
    expect(await client.accessTokens.list()).toHaveLength(defaultTokens.length);
  });
});
