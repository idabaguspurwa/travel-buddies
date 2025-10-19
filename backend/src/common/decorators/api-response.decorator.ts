import { applyDecorators } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiConflictResponse,
  ApiInternalServerErrorResponse,
} from '@nestjs/swagger';
import { ApiResponse } from '../../interfaces';

export const ApiResponse = {
  Ok: <T>(type?: any) =>
    applyDecorators(
      ApiOkResponse({
        description: 'Operation successful',
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: type ? { $ref: `#/components/schemas/${type.name}` } : { type: 'object' },
            message: { type: 'string', example: 'Operation successful' },
            timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
            statusCode: { type: 'number', example: 200 },
          },
        },
      }),
    ),

  Created: <T>(type?: any) =>
    applyDecorators(
      ApiCreatedResponse({
        description: 'Resource created successfully',
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: type ? { $ref: `#/components/schemas/${type.name}` } : { type: 'object' },
            message: { type: 'string', example: 'Resource created successfully' },
            timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
            statusCode: { type: 'number', example: 201 },
          },
        },
      }),
    ),

  BadRequest: () =>
    applyDecorators(
      ApiBadRequestResponse({
        description: 'Bad request - Invalid input data',
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Validation failed' },
            details: { type: 'array', items: { type: 'string' } },
            timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
            path: { type: 'string', example: '/api/trips' },
            method: { type: 'string', example: 'POST' },
            statusCode: { type: 'number', example: 400 },
          },
        },
      }),
    ),

  Unauthorized: () =>
    applyDecorators(
      ApiUnauthorizedResponse({
        description: 'Unauthorized - Authentication required',
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Unauthorized' },
            timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
            path: { type: 'string', example: '/api/trips' },
            method: { type: 'string', example: 'GET' },
            statusCode: { type: 'number', example: 401 },
          },
        },
      }),
    ),

  Forbidden: () =>
    applyDecorators(
      ApiForbiddenResponse({
        description: 'Forbidden - Insufficient permissions',
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Forbidden' },
            timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
            path: { type: 'string', example: '/api/trips/123' },
            method: { type: 'string', example: 'DELETE' },
            statusCode: { type: 'number', example: 403 },
          },
        },
      }),
    ),

  NotFound: () =>
    applyDecorators(
      ApiNotFoundResponse({
        description: 'Resource not found',
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Resource not found' },
            timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
            path: { type: 'string', example: '/api/trips/999' },
            method: { type: 'string', example: 'GET' },
            statusCode: { type: 'number', example: 404 },
          },
        },
      }),
    ),

  Conflict: () =>
    applyDecorators(
      ApiConflictResponse({
        description: 'Resource already exists or conflict with current state',
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Resource already exists' },
            timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
            path: { type: 'string', example: '/api/trips' },
            method: { type: 'string', example: 'POST' },
            statusCode: { type: 'number', example: 409 },
          },
        },
      }),
    ),

  InternalServerError: () =>
    applyDecorators(
      ApiInternalServerErrorResponse({
        description: 'Internal server error',
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Internal server error' },
            timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
            path: { type: 'string', example: '/api/trips' },
            method: { type: 'string', example: 'GET' },
            statusCode: { type: 'number', example: 500 },
          },
        },
      }),
    ),
};