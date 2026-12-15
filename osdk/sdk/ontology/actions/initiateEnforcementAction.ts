import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateEnforcementAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionCode: {
      displayName: 'ActionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actionDescription: {
      displayName: 'ActionDescription';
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
    fineAmount: {
      displayName: 'FineAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    initiationDate: {
      displayName: 'InitiationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolutionDate: {
      displayName: 'ResolutionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiates a formal enforcement action against a member entity for rule non-compliance.
   */
  export interface Params {
    readonly actionCode: ActionParam.PrimitiveType<'string'>;

    readonly actionDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fineAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a formal enforcement action against a member entity for rule non-compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateEnforcementAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateEnforcementAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a formal enforcement action against a member entity for rule non-compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionCode
 * @param {ActionParam.PrimitiveType<"string">} actionDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fineAmount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} initiationDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateEnforcementAction extends ActionDefinition<initiateEnforcementAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateEnforcementAction';
    description: 'Initiates a formal enforcement action against a member entity for rule non-compliance.';
    displayName: 'Initiate Enforcement Action';
    modifiedEntities: {
      EnforcementAction: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateEnforcementAction.ParamsDefinition;
    rid: 'ri.action.initiate-enforcement-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-enforcement-action';

    signatures: initiateEnforcementAction.Signatures;
  };
  apiName: 'initiateEnforcementAction';
  type: 'action';
  unsanitizedApiName: 'initiate-enforcement-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateEnforcementAction: initiateEnforcementAction = {
  apiName: 'initiateEnforcementAction',
  type: 'action',
  unsanitizedApiName: 'initiate-enforcement-action',
  osdkMetadata: $osdkMetadata,
};
