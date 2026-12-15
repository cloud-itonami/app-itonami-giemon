import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateHermesProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    configPath: {
      displayName: 'ConfigPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cronJobCount: {
      displayName: 'CronJobCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    profileName: {
      displayName: 'ProfileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileType: {
      displayName: 'ProfileType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soulContent: {
      displayName: 'SoulContent';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Toggles the active state of a Hermes simulation profile and records the activation timestamp.
   */
  export interface Params {
    readonly configPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cronJobCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly profileName: ActionParam.PrimitiveType<'string'>;

    readonly profileType: ActionParam.PrimitiveType<'string'>;

    readonly soulContent: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggles the active state of a Hermes simulation profile and records the activation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateHermesProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateHermesProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Toggles the active state of a Hermes simulation profile and records the activation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [configPath]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [cronJobCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} profileName
 * @param {ActionParam.PrimitiveType<"string">} profileType
 * @param {ActionParam.PrimitiveType<"string">} soulContent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateHermesProfile extends ActionDefinition<activateHermesProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateHermesProfile';
    description: 'Toggles the active state of a Hermes simulation profile and records the activation timestamp.';
    displayName: 'Activate Hermes Profile';
    modifiedEntities: {
      HermesProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: activateHermesProfile.ParamsDefinition;
    rid: 'ri.action.activate-hermes-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-hermes-profile';

    signatures: activateHermesProfile.Signatures;
  };
  apiName: 'activateHermesProfile';
  type: 'action';
  unsanitizedApiName: 'activate-hermes-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateHermesProfile: activateHermesProfile = {
  apiName: 'activateHermesProfile',
  type: 'action',
  unsanitizedApiName: 'activate-hermes-profile',
  osdkMetadata: $osdkMetadata,
};
