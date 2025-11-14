/*
 * Copyright (c) 2025 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { OpenApiRequestBuilder } from '@sap-cloud-sdk/openapi';
import type { Model1 } from './schema';
/**
 * Representation of the 'DefaultApi'.
 * This API is part of the 'api' service.
 */
export const DefaultApi = {
  _defaultBasePath: undefined,
  /**
   * Create a request builder for execution of get requests to the '/values' endpoint.
   * @returns The request builder, use the `execute()` method to trigger the request.
   */
  getValues: () =>
    new OpenApiRequestBuilder<Model1>(
      'get',
      '/values',
      {},
      DefaultApi._defaultBasePath
    )
};
