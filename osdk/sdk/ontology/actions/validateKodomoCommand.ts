import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateKodomoCommand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    fallbackState: {
      displayName: 'FallbackState';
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
    isWithinLimits: {
      displayName: 'IsWithinLimits';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jointAngles: {
      displayName: 'JointAngles';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productCode: {
      displayName: 'ProductCode';
      multiplicity: false;
      nullable: false;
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
    validatedAt: {
      displayName: 'ValidatedAt';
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
   * Run the fail-closed child-safety governor (kodomo-command-gate) over a 9-DoF Ohanashi command: joint limits, velocity caps, pinch ceiling, privacy telemetry, AWAI-4546 guard, guardian receipt.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fallbackState?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinLimits?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jointAngles: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly productCode: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the fail-closed child-safety governor (kodomo-command-gate) over a 9-DoF Ohanashi command: joint limits, velocity caps, pinch ceiling, privacy telemetry, AWAI-4546 guard, guardian receipt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateKodomoCommand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateKodomoCommand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the fail-closed child-safety governor (kodomo-command-gate) over a 9-DoF Ohanashi command: joint limits, velocity caps, pinch ceiling, privacy telemetry, AWAI-4546 guard, guardian receipt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fallbackState]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinLimits]
 * @param {ActionParam.PrimitiveType<"string">} jointAngles
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} productCode
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateKodomoCommand extends ActionDefinition<validateKodomoCommand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKodomoCommand';
    description: 'Run the fail-closed child-safety governor (kodomo-command-gate) over a 9-DoF Ohanashi command: joint limits, velocity caps, pinch ceiling, privacy telemetry, AWAI-4546 guard, guardian receipt.';
    displayName: 'Validate Kodomo Command';
    modifiedEntities: {
      SafetyEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: validateKodomoCommand.ParamsDefinition;
    rid: 'ri.action.validate-kodomo-command';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-kodomo-command';

    signatures: validateKodomoCommand.Signatures;
  };
  apiName: 'validateKodomoCommand';
  type: 'action';
  unsanitizedApiName: 'validate-kodomo-command';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateKodomoCommand: validateKodomoCommand = {
  apiName: 'validateKodomoCommand',
  type: 'action',
  unsanitizedApiName: 'validate-kodomo-command',
  osdkMetadata: $osdkMetadata,
};
