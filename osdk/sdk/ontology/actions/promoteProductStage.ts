import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteProductStage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrReference: {
      displayName: 'AdrReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    articulationAxisCount: {
      displayName: 'ArticulationAxisCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    developmentStage: {
      displayName: 'DevelopmentStage';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productFamily: {
      displayName: 'ProductFamily';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productName: {
      displayName: 'ProductName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    urdfPath: {
      displayName: 'UrdfPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Advances the development stage of a Giemon product model from in-design to prototype or from prototype to shipping.
   */
  export interface Params {
    readonly adrReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly articulationAxisCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly developmentStage?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly productFamily: ActionParam.PrimitiveType<'string'>;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urdfPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the development stage of a Giemon product model from in-design to prototype or from prototype to shipping.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteProductStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteProductStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the development stage of a Giemon product model from in-design to prototype or from prototype to shipping.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adrReference]
 * @param {ActionParam.PrimitiveType<"integer">} articulationAxisCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [developmentStage]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} productFamily
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [urdfPath]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteProductStage extends ActionDefinition<promoteProductStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteProductStage';
    description: 'Advances the development stage of a Giemon product model from in-design to prototype or from prototype to shipping.';
    displayName: 'Promote Product Development Stage';
    modifiedEntities: {
      GiemonProductModel: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteProductStage.ParamsDefinition;
    rid: 'ri.action.promote-product-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-product-stage';

    signatures: promoteProductStage.Signatures;
  };
  apiName: 'promoteProductStage';
  type: 'action';
  unsanitizedApiName: 'promote-product-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteProductStage: promoteProductStage = {
  apiName: 'promoteProductStage',
  type: 'action',
  unsanitizedApiName: 'promote-product-stage',
  osdkMetadata: $osdkMetadata,
};
