import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncKaigoGovernance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrReference: {
      displayName: 'AdrReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationName: {
      displayName: 'ApplicationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    careScenarioCount: {
      displayName: 'CareScenarioCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceDelegation: {
      displayName: 'GovernanceDelegation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorWrapper: {
      displayName: 'GovernorWrapper';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isGovernanceDelegated: {
      displayName: 'IsGovernanceDelegated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a synchronization of the Giemon Kaigo governor wrapper with the shared kotoba-lang/robotics governance library.
   */
  export interface Params {
    readonly adrReference: ActionParam.PrimitiveType<'string'>;

    readonly applicationName: ActionParam.PrimitiveType<'string'>;

    readonly careScenarioCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceDelegation?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorWrapper: ActionParam.PrimitiveType<'string'>;

    readonly isGovernanceDelegated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a synchronization of the Giemon Kaigo governor wrapper with the shared kotoba-lang/robotics governance library.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncKaigoGovernance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncKaigoGovernance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a synchronization of the Giemon Kaigo governor wrapper with the shared kotoba-lang/robotics governance library.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adrReference
 * @param {ActionParam.PrimitiveType<"string">} applicationName
 * @param {ActionParam.PrimitiveType<"integer">} [careScenarioCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [governanceDelegation]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorWrapper
 * @param {ActionParam.PrimitiveType<"boolean">} [isGovernanceDelegated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncKaigoGovernance extends ActionDefinition<syncKaigoGovernance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncKaigoGovernance';
    description: 'Triggers a synchronization of the Giemon Kaigo governor wrapper with the shared kotoba-lang/robotics governance library.';
    displayName: 'Synchronize Kaigo Governance';
    modifiedEntities: {
      GiemonKaigoApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: syncKaigoGovernance.ParamsDefinition;
    rid: 'ri.action.sync-kaigo-governance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-kaigo-governance';

    signatures: syncKaigoGovernance.Signatures;
  };
  apiName: 'syncKaigoGovernance';
  type: 'action';
  unsanitizedApiName: 'sync-kaigo-governance';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncKaigoGovernance: syncKaigoGovernance = {
  apiName: 'syncKaigoGovernance',
  type: 'action',
  unsanitizedApiName: 'sync-kaigo-governance',
  osdkMetadata: $osdkMetadata,
};
