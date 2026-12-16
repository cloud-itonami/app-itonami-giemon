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
    applicationName: {
      displayName: 'ApplicationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    careRecipientId: {
      displayName: 'CareRecipientId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceWrapperVersion: {
      displayName: 'GovernanceWrapperVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCareActive: {
      displayName: 'IsCareActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCareSession: {
      displayName: 'LastCareSession';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Synchronize the Kaigo application's governor wrapper version and care session state, updating isCareActive and lastCareSession.
   */
  export interface Params {
    readonly applicationName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly careRecipientId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceWrapperVersion: ActionParam.PrimitiveType<'string'>;

    readonly isCareActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCareSession?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronize the Kaigo application's governor wrapper version and care session state, updating isCareActive and lastCareSession.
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
 * Synchronize the Kaigo application's governor wrapper version and care session state, updating isCareActive and lastCareSession.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicationName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} careRecipientId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceWrapperVersion
 * @param {ActionParam.PrimitiveType<"boolean">} [isCareActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCareSession]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncKaigoGovernance extends ActionDefinition<syncKaigoGovernance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncKaigoGovernance';
    description: "Synchronize the Kaigo application's governor wrapper version and care session state, updating isCareActive and lastCareSession.";
    displayName: 'Sync Kaigo Governance';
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
